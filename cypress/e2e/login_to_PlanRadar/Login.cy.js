describe('Login by email and password', () => 
{

  it('login to plan Radar', () => {
    cy.visit('https://www.planradar.com/login')

    cy.get("#email").type("ahmedtaher86@gmail.com");
    cy.get('[class="btn-block  btn-fetching-edge  btn btn-success"]').click();
    cy.get("#password").type("qwertyuiop");
    cy.get('[class="btn-block  btn-fetching-edge  btn btn-success"]').click();
 })

 

})


